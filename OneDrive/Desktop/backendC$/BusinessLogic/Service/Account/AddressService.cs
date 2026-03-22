using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OSBackend.DataAccess.Models;
using OSBackend.DataAccess.Repository;
using OSBackend.Presentation.DTO.User;

namespace OSBackend.BusinessLogic.Service.Account
{
    public class AddressService : IAddressService
    {
        private readonly IUnitOfWork _unitOfWork;

        public AddressService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<IEnumerable<AddressDTO>> GetUserAddressesAsync(int userId)
        {
            var addresses = await _unitOfWork.Repository<Address>().FindAsync(a => a.UserId == userId);
            return addresses.Select(a => new AddressDTO
            {
                Id = a.Id,
                UserId = a.UserId,
                AddressLine = a.AddressLine,
                City = a.City,
                State = a.State,
                Country = a.Country,
                PostalCode = a.PostalCode,
                IsDefault = a.IsDefault
            }).ToList();
        }

        public async Task<AddressDTO> AddAddressAsync(int userId, AddressCreateDTO dto)
        {
            var addresses = await _unitOfWork.Repository<Address>().FindAsync(a => a.UserId == userId);
            bool isFirst = !addresses.Any();

            var addr = new Address
            {
                UserId = userId,
                AddressLine = dto.AddressLine,
                City = dto.City,
                State = dto.State,
                Country = dto.Country,
                PostalCode = dto.PostalCode,
                IsDefault = dto.IsDefault || isFirst,
                CreatedAt = System.DateTime.UtcNow
            };

            if (addr.IsDefault && !isFirst)
            {
                foreach(var a in addresses)
                {
                    a.IsDefault = false;
                    _unitOfWork.Repository<Address>().Update(a);
                }
            }

            await _unitOfWork.Repository<Address>().AddAsync(addr);
            await _unitOfWork.CompleteAsync();

            return new AddressDTO
            {
                Id = addr.Id,
                UserId = addr.UserId,
                AddressLine = addr.AddressLine,
                City = addr.City,
                State = addr.State,
                Country = addr.Country,
                PostalCode = addr.PostalCode,
                IsDefault = addr.IsDefault
            };
        }

        public async Task<bool> DeleteAddressAsync(int userId, int addressId)
        {
            var addr = await _unitOfWork.Repository<Address>().GetByIdAsync(addressId);
            if (addr == null || addr.UserId != userId) return false;

            _unitOfWork.Repository<Address>().Delete(addr);
            await _unitOfWork.CompleteAsync();
            return true;
        }

        public async Task<bool> SetDefaultAddressAsync(int userId, int addressId)
        {
            var addresses = await _unitOfWork.Repository<Address>().FindAsync(a => a.UserId == userId);
            bool found = false;

            foreach(var a in addresses)
            {
                if (a.Id == addressId)
                {
                    a.IsDefault = true;
                    found = true;
                }
                else
                {
                    a.IsDefault = false;
                }
                _unitOfWork.Repository<Address>().Update(a);
            }

            if (found) await _unitOfWork.CompleteAsync();
            return found;
        }
    }
}
