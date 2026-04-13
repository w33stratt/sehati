namespace Model.Layanan.Siukak
{
    public enum SiukakStatus
    {
        Submitted = 10,
        ApprovedByPtsa = 20,
        EvaluatorAssigned = 30,
        AuditDateAssigned = 40,        
        VerifiedByEvaluator = 50,
        RequiringNCToBeUploaded = 51,
        NCUploaded = 52,
        EvaluationBillingGenerated = 60,
        EvaluationInvoiceGenerated = 70,
        EvaluationReceiptGenerated = 80,
        ApprovedByKasi = 90,
        ReturnedByKasi = 91,
        ApprovedByKasubdit = 100,
        ReturnedByKasubdit = 101,        
        ApprovedByDirektur = 110,
        ReturnedByDirektur = 111,
        ApprovedByKabagHukum = 120,
        ReturnedByKabagHukum = 121,        
        PermitNumberAssigned = 130,
        ApprovedByDirjen = 140,
        ReturnedByDirjen = 141,
        BillingGenerated = 150,
        InvoiceGenerated = 160,
        ReceiptGenerated = 170,
        SignedByDirjen = 180,
        Rejected = 777,
        Revised = 888,
        Finished = 999,
    }
}
