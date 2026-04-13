using MicrovacWebCore;

namespace Model.Layanan.TUKS.Pengembangan
{
    public class PengembanganTuksTask : IConstant
    {
        public const string EvaluatorApproval = "tuks_pg_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tuks_pg_ut_coordinator_approval_001";
        public const string KasubditApproval = "tuks_pg_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tuks_pg_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tuks_pg_ut_kabag_hukum_approval_001";
        public const string DirjenApproval = "tuks_pg_ut_dirjen_approval_001";
        public const string PaidMessage = "tuks_pg_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "tuks_pg_st_generate_billing_code_001";
        public const string GenerateInvoice = "tuks_pg_st_generate_invoice_001";
        public const string Finalize = "tuks_pg_st_finalize_001";
    }
}
