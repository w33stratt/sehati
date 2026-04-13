using Microsoft.AspNetCore.Http;
using System.Collections.Generic;

namespace Model.Common.Dto
{
    public class UserDto
    {
        public string Id { get; set; }
        public string UserName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public string FullName { get; set; }
        public string DjplUserId { get; set; }
        public bool IsActive { get; set; }
        public string Password { get; set; }
        public string PasswordRepeat { get; set; }
        public string PasswordOld { get; set; }        
        public List<ClaimDto> Claims { get; set; }
        public string FkCompanyId { get; set; }
        public string FkEmployeeId { get; set; }
    }
}
