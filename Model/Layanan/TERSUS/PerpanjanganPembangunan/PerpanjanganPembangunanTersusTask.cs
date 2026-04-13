using MicrovacWebCore;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTersusTask : IConstant
    {
        public const string EvaluatorApproval = "tersus_jb_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tersus_jb_ut_coordinator_approval_001";
        public const string KasubditApproval = "tersus_jb_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tersus_jb_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tersus_jb_ut_kabag_hukum_approval_001";
        public const string DirjenApproval = "tersus_jb_ut_dirjen_approval_001";
        public const string PaidMessage = "tersus_jb_msg_wait_for_payment_001";

        // SERVICE TASK	
        public const string GenerateBillingCode = "tersus_jb_st_generate_billing_code_001";
        public const string GenerateInvoice = "tersus_jb_st_generate_invoice_001";
        public const string Finalize = "tersus_jb_st_finalize_001";
    }
}
