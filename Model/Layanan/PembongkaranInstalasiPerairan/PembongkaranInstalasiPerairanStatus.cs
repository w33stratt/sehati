namespace Model.Layanan.PembongkaranInstalasiPerairan;

public enum PembongkaranInstalasiPerairanStatus
{
    Submitted = 10,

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

    BillingGenerated = 110,
    InvoiceGenerated = 120,

    Rejected = 777,
    Revised = 888,
    Finished = 999,
}
