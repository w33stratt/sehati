namespace Model.Layanan.RSO
{
    public enum RsoStatus
    {
        Submitted = 10,

        AuditDateAssigned = 20,
        PresentationUpload = 21,

        ApprovedByEvaluator = 30,
        ReturnedByEvaluator = 31,

        ApprovedByCoordinator = 40,
        ReturnedByCoordinator = 41,

        ApprovedByKasubdit = 50,
        ReturnedByKasubdit = 51,

        ApprovedByDirektur = 60,
        ReturnedByDirektur = 61,

        ApprovedByKabagHukum = 70,
        ReturnedByKabagHukum = 71,

        ApprovedBySesdit = 80,
        ReturnedBySesdit = 81,

        ApprovedByDirjen = 90,
        ReturnedByDirjen = 91,

        BillingGenerated = 150,
        InvoiceGenerated = 160,
        ReceiptGenerated = 170,

        Rejected = 777,
        Revised = 888,
        Finished = 999,
    }
}
