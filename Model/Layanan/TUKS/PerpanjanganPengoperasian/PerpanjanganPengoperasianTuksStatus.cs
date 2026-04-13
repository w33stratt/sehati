namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public enum PerpanjanganPengoperasianTuksStatus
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
        //ApprovedBySesdit = 70,
        //ReturnedBySesdit = 71,
        //ApprovedByDirjen = 80,
        //ReturnedByDirjen = 81,
        BillingGenerated = 90,
        InvoiceGenerated = 100,
        Rejected = 777,
        Revised = 888,
        Finished = 999,
    }
}
