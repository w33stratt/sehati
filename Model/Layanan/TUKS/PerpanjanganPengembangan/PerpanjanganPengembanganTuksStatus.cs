namespace Model.Layanan.TUKS.PerpanjanganPengembangan
{
    public enum PerpanjanganPengembanganTuksStatus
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
        ApprovedByDirjen = 70,
        ReturnedByDirjen = 71,
        BillingGenerated = 80,
        InvoiceGenerated = 90,
        Rejected = 777,
        Revised = 888,
        Finished = 999,
    }
}
