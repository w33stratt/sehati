namespace Model.Layanan.KerjaKerukReklamasi
{
    public enum KerjaKerukReklamasiStatus
    {
        Submitted = 10,

        AuditDateAssigned = 11,
        ApprovedByEvaluator = 20,
        ReturnedByEvaluator = 21,
        ApprovedByCoordinator = 30,
        ReturnedByCoordinator = 31,
        ApprovedByKasubdit = 40,
        ReturnedByKasubdit = 41,
        ApprovedByDirektur = 50,
        ReturnedByDirektur = 51,
        ApprovedByKabagHukum = 60,
        ReturnedByKabagHukum = 61,
        ApprovedBySesdit = 70,
        ReturnedBySesdit = 71,
        ApprovedByDirjen = 80,
        ReturnedByDirjen = 81,

        // perpanjangan
        PerpanjanganAuditDateAssigned = 511,
        PerpanjanganApprovedByEvaluator = 520,
        PerpanjanganReturnedByEvaluator = 521,
        PerpanjanganApprovedByCoordinator = 530,
        PerpanjanganReturnedByCoordinator = 531,
        PerpanjanganApprovedByKasubdit = 540,
        PerpanjanganReturnedByKasubdit = 541,
        PerpanjanganApprovedByDirektur = 550,
        PerpanjanganReturnedByDirektur = 551,
        PerpanjanganApprovedByKabagHukum = 560,
        PerpanjanganReturnedByKabagHukum = 561,
        PerpanjanganApprovedBySesdit = 570,
        PerpanjanganReturnedBySesdit = 571,
        PerpanjanganApprovedByDirjen = 580,
        PerpanjanganReturnedByDirjen = 581,

        BillingGenerated = 110,
        InvoiceGenerated = 120,
        Rejected = 777,
        Revised = 888,
        Finished = 999,
    }
}
