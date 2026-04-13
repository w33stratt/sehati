using MicrovacWebCore;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTuksTask : IConstant
    {
        public const string EvaluatorApproval = "tuks_jb_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tuks_jb_ut_coordinator_approval_001";
        public const string KasubditApproval = "tuks_jb_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tuks_jb_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tuks_jb_ut_kabag_hukum_approval_001";
        public const string DirjenApproval = "tuks_jb_ut_dirjen_approval_001";
        public const string PaidMessage = "tuks_jb_msg_wait_for_payment_001";

        // SERVICE TASK	
        public const string GenerateBillingCode = "tuks_jb_st_generate_billing_code_001";
        public const string GenerateInvoice = "tuks_jb_st_generate_invoice_001";
        public const string Finalize = "tuks_jb_st_finalize_001";
    }
}
