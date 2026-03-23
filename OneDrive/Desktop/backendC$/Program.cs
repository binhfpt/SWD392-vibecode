using Microsoft.EntityFrameworkCore;
using OSBackend.DataAccess.AppContext;
using OSBackend.DataAccess.Repository;
using OSBackend.BusinessLogic.Service.Auth;
using OSBackend.BusinessLogic.Service.Catalog;
using OSBackend.BusinessLogic.Service.Content;
using OSBackend.BusinessLogic.Service.Sales;
using OSBackend.BusinessLogic.Service.Account;
using OSBackend.BusinessLogic.Service.ExternalServices;
using OSBackend.DataAccess.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
    });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IBrandService, BrandService>();
builder.Services.AddScoped<IProductCategoryService, ProductCategoryService>();
builder.Services.AddScoped<ISliderService, SliderService>();
builder.Services.AddScoped<IBannerService, BannerService>();
builder.Services.AddScoped<IProductService, ProductService>();
builder.Services.AddScoped<IReviewService, ReviewService>();
builder.Services.AddScoped<ICartService, CartService>();
builder.Services.AddScoped<IOrderService, OrderService>();
builder.Services.AddScoped<IAddressService, AddressService>();
builder.Services.AddScoped<IWishlistService, WishlistService>();
builder.Services.AddScoped<IBlogService, BlogService>();
builder.Services.AddScoped<IPostService, PostService>();
builder.Services.AddScoped<IUserAdminService, UserAdminService>();
builder.Services.AddScoped<ISettingService, SettingService>();
builder.Services.Configure<CloudinarySettings>(builder.Configuration.GetSection("CloudinarySettings"));
builder.Services.AddScoped<IImageService, ImageService>();

builder.Services.AddAuthentication(Microsoft.AspNetCore.Authentication.JwtBearer.JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new Microsoft.IdentityModel.Tokens.TokenValidationParameters
        {
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(System.Text.Encoding.ASCII.GetBytes("b2c1592c300ff0976527b140cc53d4c38d38bf0303328e9d300c0a90aa159752_SecureRandomKeyHere")),
            ValidateIssuer = false,
            ValidateAudience = false
        };
    });

var app = builder.Build();

// Seeding Logic
if (args.Contains("seed"))
{
    using var scope = app.Services.CreateScope();
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    
    Console.WriteLine("Seeding data...");

    // 1. Ensure Category & Brand
    var category = context.ProductCategories.FirstOrDefault(c => c.Name == "Electronics") 
                   ?? new ProductCategory { Name = "Electronics", Description = "Gadgets and devices" };
    if (category.Id == 0) context.ProductCategories.Add(category);

    var brand = context.Brands.FirstOrDefault(b => b.Name == "Samsung")
                ?? new Brand { Name = "Samsung", Description = "Leading electronics brand" };
    if (brand.Id == 0) context.Brands.Add(brand);

    context.SaveChanges();

    // 2. Create Product with Variants
    var productName = "Samsung Galaxy S24 Ultra";
    var product = context.Products.FirstOrDefault(p => p.Name == productName);
    if (product == null)
    {
        product = new Product
        {
            CategoryId = category.Id,
            BrandId = brand.Id,
            Name = productName,
            Description = "The ultimate AI-powered flagship smartphone.",
            BasePrice = 1199,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };
        context.Products.Add(product);
        context.SaveChanges();

        // Add Variants
        var variants = new List<ProductVariant>
        {
            new() { ProductId = product.Id, Sku = "S24U-256-BLK", Color = "Titanium Black", Size = "256GB", Price = 1199, CreatedAt = DateTime.UtcNow },
            new() { ProductId = product.Id, Sku = "S24U-512-GRY", Color = "Titanium Gray", Size = "512GB", Price = 1299, CreatedAt = DateTime.UtcNow },
            new() { ProductId = product.Id, Sku = "S24U-1TB-YEL", Color = "Titanium Yellow", Size = "1TB", Price = 1499, CreatedAt = DateTime.UtcNow }
        };
        context.ProductVariants.AddRange(variants);
        
        // Add Images
        context.ProductImages.Add(new ProductImage 
        { 
            ProductId = product.Id, 
            ImageUrl = "https://images.samsung.com/is/image/samsung/p6pim/vn/2401/gallery/vn-galaxy-s24-s928-sm-s928bztqvnv-thumb-539305417", 
            IsPrimary = true 
        });
    }

    // 3. Create Users
    if (!context.Users.Any(u => u.Email == "admin@os.com"))
    {
        context.Users.Add(new User
        {
            Name = "System Admin",
            Email = "admin@os.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
            Role = "Admin",
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        });
    }

    if (!context.Users.Any(u => u.Email == "user@os.com"))
    {
        context.Users.Add(new User
        {
            Name = "Standard User",
            Email = "user@os.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("User@123"),
            Role = "Customer",
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        });
    }

    if (!context.Users.Any(u => u.Email == "customer@os.com"))
    {
        context.Users.Add(new User
        {
            Name = "John Customer",
            Email = "customer@os.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Cust@123"),
            Role = "Customer",
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        });
    }

    if (!context.Blogs.Any(b => b.Title == "Tech Trends 2024"))
    {
        var blog1 = new Blog { Title = "Tech Trends 2024", IsActive = true };
        context.Blogs.Add(blog1);
        context.SaveChanges();

        if (!context.Posts.Any(p => p.Title == "The Rise of Agentic AI"))
        {
            context.Posts.Add(new Post 
            { 
                BlogId = blog1.Id, 
                Title = "The Rise of Agentic AI", 
                Content = "Agentic AI is transforming how we build software. By giving LLMs tools and autonomy, we can solve complex tasks once thought impossible...",
                ImageUrl = "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            });
        }
    }

    if (!context.Blogs.Any(b => b.Title == "Store Announcements"))
    {
        var blog2 = new Blog { Title = "Store Announcements", IsActive = true };
        context.Blogs.Add(blog2);
        context.SaveChanges();

        if (!context.Posts.Any(p => p.Title == "Grand Opening: Antigravity Store"))
        {
            context.Posts.Add(new Post 
            { 
                BlogId = blog2.Id, 
                Title = "Grand Opening: Antigravity Store", 
                Content = "We are thrilled to announce the launch of our new flagship store. Visit us for the latest in premium tech gear and exclusive offers.",
                ImageUrl = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            });
        }
    }

    if (!context.Sliders.Any())
    {
        context.Sliders.Add(new Slider 
        { 
            Title = "Next-Gen Tech is Here", 
            ImageUrl = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1920&q=80", 
            LinkUrl = "/products",
            DisplayOrder = 1,
            IsActive = true 
        });
        context.Sliders.Add(new Slider 
        { 
            Title = "Summer Sale: 40% Off", 
            ImageUrl = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=80", 
            LinkUrl = "/products",
            DisplayOrder = 2,
            IsActive = true 
        });
    }

    if (!context.SystemSettings.Any())
    {
        context.SystemSettings.Add(new SystemSetting { Key = "StoreName", Value = "Antigravity Store", Group = "General" });
        context.SystemSettings.Add(new SystemSetting { Key = "ContactEmail", Value = "support@antigravity.com", Group = "General" });
    }

    context.SaveChanges();
    Console.WriteLine("Seeding completed successfully!");
    return;
}


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAngular");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
