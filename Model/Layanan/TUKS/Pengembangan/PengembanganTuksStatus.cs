namespace Model.Layanan.TUKS.Pengembangan
{
    public enum PengembanganTuksStatus
    {
        Submitted = 10,
        ApprovedByEvaluator = 20,
        ApprovedByCoordinator = 30,
        ReturnedByCoordinator = 31,
        ApprovedByKasubdit = 40,
        ReturnedByKasubdit = 41,
        ApprovedByDirektur = 50,
        ReturnedByDirektur = 51,
        ApprovedByKabagHukum = 60,
        ReturnedByKabagHukum = 61,        
        ApprovedByDirjen = 70,
        ReturnedByDirjen = 71,
        BillingGenerated = 80,
        InvoiceGenerated = 90,
        Rejected = 777,
        Revised = 888,
        Finished = 999,
    }
}
