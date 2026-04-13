using MicrovacWebCore;

namespace Model.Layanan.PembongkaranInstalasiPerairan
{
    public class PembongkaranInstalasiPerairanTask : IConstant
    {
        public const string EvaluatorApproval = "bongkar_bangunan_kplp_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "bongkar_bangunan_kplp_ut_coordinator_approval_001";
        public const string KasubditApproval = "bongkar_bangunan_kplp_ut_kasubdit_approval_001";
        public const string DirekturApproval = "bongkar_bangunan_kplp_ut_direktur_approval_001";
        public const string KabagHukumApproval = "bongkar_bangunan_kplp_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "bongkar_bangunan_kplp_ut_sesdit_approval_001";
        public const string DirjenApproval = "bongkar_bangunan_kplp_ut_dirjen_approval_001";
        public const string PaidMessage = "bongkar_bangunan_kplp_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "bongkar_bangunan_kplp_st_generate_billing_code_001";
        public const string GenerateInvoice = "bongkar_bangunan_kplp_st_generate_invoice_001";
        public const string Finalize = "bongkar_bangunan_kplp_st_finalize_001";
        public const string Reject = "bongkar_bangunan_kplp_st_reject_001";
    }
}
