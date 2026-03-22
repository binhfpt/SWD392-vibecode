using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;

namespace OSBackend.Infrastructure.ExternalServices
{
    public interface IImageService
    {
        Task<string> UploadImageAsync(IFormFile file);
    }
}
