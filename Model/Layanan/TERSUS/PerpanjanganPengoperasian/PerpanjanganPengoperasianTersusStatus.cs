namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public enum PerpanjanganPengoperasianTersusStatus
    {
        Submitted = 10,
        ApprovedByEvaluator = 20,
        ApprovedByCoordinator = 30,
        ReturnedByCoordinator = 31,
        ApprovedByKasubdit = 40,
        ReturnedByKasubdit = 41,
        ApprovedByKabagHukum = 50,
        ReturnedByKabagHukum = 51,
        ApprovedByDirektur = 60,
        ReturnedByDirektur = 61,       
        BillingGenerated = 90,
        InvoiceGenerated = 100,
        Rejected = 777,
        Revised = 888,
        Finished = 999,
    }
}
