using System.Collections.Generic;

namespace Model.Dto
{
    public class KeycloakUserDto
    {
        public KeycloakUserDto()
        {
            RealmRoles = [];
            Credentials = [];
            Attributes = [];
            RequiredActions = [];
        }

        public string Id { get; set; }
        public string Username { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public bool EmailVerified { get; set; }
        public bool Enabled { get; set; }
        public List<string> RealmRoles { get; set; }

        public List<KeycloakCredentialDto> Credentials { get; set; }
        public Dictionary<string, object> Attributes { get; set; }
        public List<string> RequiredActions { get; set; }
    }
}
