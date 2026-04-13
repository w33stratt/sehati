namespace Model.Interfaces
{
    public interface IHasPayment
    {
        public Payment Payment { get; set; }
        public long? FkPaymentId { get; set; }
    }
}
