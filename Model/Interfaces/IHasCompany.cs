namespace Model.Interfaces
{
    public interface IHasCompany
    {
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }
    }
}
