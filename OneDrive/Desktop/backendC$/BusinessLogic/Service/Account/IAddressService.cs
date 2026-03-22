using System.Collections.Generic;
using System.Threading.Tasks;
using OSBackend.Presentation.DTO.User;

namespace OSBackend.BusinessLogic.Service.Account
{
    public interface IAddressService
    {
        Task<IEnumerable<AddressDTO>> GetUserAddressesAsync(int userId);
        Task<AddressDTO> AddAddressAsync(int userId, AddressCreateDTO dto);
        Task<bool> DeleteAddressAsync(int userId, int addressId);
        Task<bool> SetDefaultAddressAsync(int userId, int addressId);
    }
}
