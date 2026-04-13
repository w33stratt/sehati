namespace Model.Dto
{
    public class KeycloakCredentialDto
    {
        public string Type { get; set; }
        public string Value { get; set; }
        public bool Temporary { get; set; }
    }
}