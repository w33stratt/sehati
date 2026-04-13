using Microsoft.AspNetCore.Identity;
using MicrovacWebCore;
using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class SehatiUser : IdentityUser, IModel
    {
        public override string Id { get => base.Id; set => base.Id = value; }
        public override string UserName { get => base.UserName; set => base.UserName = value; }
        public override string Email { get => base.Email; set => base.Email = value; }
        public override string PhoneNumber { get => base.PhoneNumber; set => base.PhoneNumber = value; }

        [NotGenerated]
        [JsonIgnore]
        public override string PasswordHash { get => base.PasswordHash; set => base.PasswordHash = value; }

        [NotGenerated]
        [JsonIgnore]
        public override string ConcurrencyStamp { get => base.ConcurrencyStamp; set => base.ConcurrencyStamp = value; }

        [NotGenerated]
        [JsonIgnore]
        public override string SecurityStamp { get => base.SecurityStamp; set => base.SecurityStamp = value; }

        public string FullName { get; set; }
        public string DjplUserId { get; set; }
        public bool IsActive { get; set; }

        /// <summary>
        /// Navigation property for the roles this user belongs to.
        /// </summary>
        [NotGenerated]
        [NotImported]
        public virtual ICollection<IdentityUserRole<string>> Roles { get; } = new List<IdentityUserRole<string>>();

        /// <summary>
        /// Navigation property for the claims this user possesses.
        /// </summary>
        [NotGenerated]
        [NotImported]
        public virtual ICollection<IdentityUserClaim<string>> Claims { get; } = new List<IdentityUserClaim<string>>();

        /// <summary>
        /// Navigation property for this users login accounts.
        /// </summary>
        [NotGenerated]
        [NotImported]
        public virtual ICollection<IdentityUserLogin<string>> Logins { get; } = new List<IdentityUserLogin<string>>();

        [ForeignKey("FkCompanyId")]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        [ForeignKey("FkEmployeeId")]
        public Employee Employee { get; set; }
        public string FkEmployeeId { get; set; }
    }
}