using Microsoft.EntityFrameworkCore;
using OSBackend.DataAccess.AppContext;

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

builder.Services.AddScoped(typeof(OSBackend.DataAccess.Repository.IGenericRepository<>), typeof(OSBackend.DataAccess.Repository.GenericRepository<>));
builder.Services.AddScoped<OSBackend.DataAccess.Repository.IUnitOfWork, OSBackend.DataAccess.Repository.UnitOfWork>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Auth.IAuthService, OSBackend.BusinessLogic.Service.Auth.AuthService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Catalog.IBrandService, OSBackend.BusinessLogic.Service.Catalog.BrandService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Catalog.IProductCategoryService, OSBackend.BusinessLogic.Service.Catalog.ProductCategoryService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Content.ISliderService, OSBackend.BusinessLogic.Service.Content.SliderService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Content.IBannerService, OSBackend.BusinessLogic.Service.Content.BannerService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Catalog.IProductService, OSBackend.BusinessLogic.Service.Catalog.ProductService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Catalog.IReviewService, OSBackend.BusinessLogic.Service.Catalog.ReviewService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Sales.ICartService, OSBackend.BusinessLogic.Service.Sales.CartService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Sales.IOrderService, OSBackend.BusinessLogic.Service.Sales.OrderService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Account.IAddressService, OSBackend.BusinessLogic.Service.Account.AddressService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Account.IWishlistService, OSBackend.BusinessLogic.Service.Account.WishlistService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Catalog.IBlogService, OSBackend.BusinessLogic.Service.Catalog.BlogService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Catalog.IPostService, OSBackend.BusinessLogic.Service.Catalog.PostService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Auth.IUserAdminService, OSBackend.BusinessLogic.Service.Auth.UserAdminService>();
builder.Services.AddScoped<OSBackend.BusinessLogic.Service.Catalog.ISettingService, OSBackend.BusinessLogic.Service.Catalog.SettingService>();
builder.Services.Configure<OSBackend.Infrastructure.ExternalServices.CloudinarySettings>(builder.Configuration.GetSection("CloudinarySettings"));
builder.Services.AddScoped<OSBackend.Infrastructure.ExternalServices.IImageService, OSBackend.Infrastructure.ExternalServices.ImageService>();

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
                   ?? new OSBackend.DataAccess.Models.ProductCategory { Name = "Electronics", Description = "Gadgets and devices" };
    if (category.Id == 0) context.ProductCategories.Add(category);

    var brand = context.Brands.FirstOrDefault(b => b.Name == "Samsung")
                ?? new OSBackend.DataAccess.Models.Brand { Name = "Samsung", Description = "Leading electronics brand" };
    if (brand.Id == 0) context.Brands.Add(brand);

    context.SaveChanges();

    // 2. Create Product with Variants
    var productName = "Samsung Galaxy S24 Ultra";
    var product = context.Products.FirstOrDefault(p => p.Name == productName);
    if (product == null)
    {
        product = new OSBackend.DataAccess.Models.Product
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
        var variants = new List<OSBackend.DataAccess.Models.ProductVariant>
        {
            new() { ProductId = product.Id, Sku = "S24U-256-BLK", Color = "Titanium Black", Size = "256GB", Price = 1199, CreatedAt = DateTime.UtcNow },
            new() { ProductId = product.Id, Sku = "S24U-512-GRY", Color = "Titanium Gray", Size = "512GB", Price = 1299, CreatedAt = DateTime.UtcNow },
            new() { ProductId = product.Id, Sku = "S24U-1TB-YEL", Color = "Titanium Yellow", Size = "1TB", Price = 1499, CreatedAt = DateTime.UtcNow }
        };
        context.ProductVariants.AddRange(variants);
        
        // Add Images
        context.ProductImages.Add(new OSBackend.DataAccess.Models.ProductImage 
        { 
            ProductId = product.Id, 
            ImageUrl = "https://images.samsung.com/is/image/samsung/p6pim/vn/2401/gallery/vn-galaxy-s24-s928-sm-s928bztqvnv-thumb-539305417", 
            IsPrimary = true 
        });
    }

    // 3. Create Users
    if (!context.Users.Any(u => u.Email == "admin@os.com"))
    {
        context.Users.Add(new OSBackend.DataAccess.Models.User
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
        context.Users.Add(new OSBackend.DataAccess.Models.User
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
        context.Users.Add(new OSBackend.DataAccess.Models.User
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
        var blog1 = new OSBackend.DataAccess.Models.Blog { Title = "Tech Trends 2024", IsActive = true };
        context.Blogs.Add(blog1);
        context.SaveChanges();

        if (!context.Posts.Any(p => p.Title == "The Rise of Agentic AI"))
        {
            context.Posts.Add(new OSBackend.DataAccess.Models.Post 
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
        var blog2 = new OSBackend.DataAccess.Models.Blog { Title = "Store Announcements", IsActive = true };
        context.Blogs.Add(blog2);
        context.SaveChanges();

        if (!context.Posts.Any(p => p.Title == "Grand Opening: Antigravity Store"))
        {
            context.Posts.Add(new OSBackend.DataAccess.Models.Post 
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
        context.Sliders.Add(new OSBackend.DataAccess.Models.Slider 
        { 
            Title = "Next-Gen Tech is Here", 
            ImageUrl = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1920&q=80", 
            LinkUrl = "/products",
            DisplayOrder = 1,
            IsActive = true 
        });
        context.Sliders.Add(new OSBackend.DataAccess.Models.Slider 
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
        context.SystemSettings.Add(new OSBackend.DataAccess.Models.SystemSetting { Key = "StoreName", Value = "Antigravity Store", Group = "General" });
        context.SystemSettings.Add(new OSBackend.DataAccess.Models.SystemSetting { Key = "ContactEmail", Value = "support@antigravity.com", Group = "General" });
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
