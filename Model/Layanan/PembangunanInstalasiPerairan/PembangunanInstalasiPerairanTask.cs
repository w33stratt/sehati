using MicrovacWebCore;

namespace Model.Layanan.PembangunanInstalasiPerairan
{
    public class PembangunanInstalasiPerairanTask : IConstant
    {
        public const string EvaluatorApproval = "bangunan_instalasi_kplp_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "bangunan_instalasi_kplp_ut_coordinator_approval_001";
        public const string KasubditApproval = "bangunan_instalasi_kplp_ut_kasubdit_approval_001";
        public const string DirekturApproval = "bangunan_instalasi_kplp_ut_direktur_approval_001";
        public const string KabagHukumApproval = "bangunan_instalasi_kplp_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "bangunan_instalasi_kplp_ut_sesdit_approval_001";
        public const string DirjenApproval = "bangunan_instalasi_kplp_ut_dirjen_approval_001";
        public const string PaidMessage = "bangunan_instalasi_kplp_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "bangunan_instalasi_kplp_st_generate_billing_code_001";
        public const string GenerateInvoice = "bangunan_instalasi_kplp_st_generate_invoice_001";
        public const string Finalize = "bangunan_instalasi_kplp_st_finalize_001";
        public const string Reject = "bangunan_instalasi_kplp_st_reject_001";
    }
}
