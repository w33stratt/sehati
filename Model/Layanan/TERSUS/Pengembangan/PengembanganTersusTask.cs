using MicrovacWebCore;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class PengembanganTersusTask : IConstant
    {
        public const string EvaluatorApproval = "tersus_pg_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tersus_pg_ut_coordinator_approval_001";
        public const string KasubditApproval = "tersus_pg_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tersus_pg_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tersus_pg_ut_kabag_hukum_approval_001";
        public const string DirjenApproval = "tersus_pg_ut_dirjen_approval_001";
        public const string PaidMessage = "tersus_pg_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "tersus_pg_st_generate_billing_code_001";
        public const string GenerateInvoice = "tersus_pg_st_generate_invoice_001";
        public const string Finalize = "tersus_pg_st_finalize_001";
    }
}
