using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;

namespace OSBackend.BusinessLogic.Service.ExternalServices
{
    public interface IImageService
    {
        Task<string> UploadImageAsync(IFormFile file);
    }
}
