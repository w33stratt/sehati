namespace Model.Layanan.EBLANKO;
public enum EblankoStatus
{
    Submitted = 10,
    VerifiedByCoordinator = 20,
    VerifiedByTreasurer = 30,
    BillingGenerated = 40,
    InvoiceGenerated = 50,
    Rejected = 777,
    Revised = 888,
    Finished = 999,
}
