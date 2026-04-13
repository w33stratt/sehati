using MicrovacWebCore;

namespace Model.Layanan.TUKS.PerpanjanganPengembangan
{
    public class PerpanjanganPengembanganTuksTask : IConstant
    {
        public const string EvaluatorApproval = "tuks_jg_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tuks_jg_ut_coordinator_approval_001";
        public const string KasubditApproval = "tuks_jg_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tuks_jg_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tuks_jg_ut_kabag_hukum_approval_001";
        public const string DirjenApproval = "tuks_jg_ut_dirjen_approval_001";
        public const string PaidMessage = "tuks_jg_msg_wait_for_payment_001";

        // SERVICE TASK	
        public const string GenerateBillingCode = "tuks_jg_st_generate_billing_code_001";
        public const string GenerateInvoice = "tuks_jg_st_generate_invoice_001";
        public const string Finalize = "tuks_jg_st_finalize_001";
    }
}
