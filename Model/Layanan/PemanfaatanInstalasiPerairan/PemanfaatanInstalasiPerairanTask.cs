using MicrovacWebCore;

namespace Model.Layanan.PemanfaatanInstalasiPerairan
{
    public class PemanfaatanInstalasiPerairanTask : IConstant
    {
        public const string EvaluatorApproval = "jangka_waktu_kplp_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "jangka_waktu_kplp_ut_coordinator_approval_001";
        public const string KasubditApproval = "jangka_waktu_kplp_ut_kasubdit_approval_001";
        public const string DirekturApproval = "jangka_waktu_kplp_ut_direktur_approval_001";
        public const string KabagHukumApproval = "jangka_waktu_kplp_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "jangka_waktu_kplp_ut_sesdit_approval_001";
        public const string DirjenApproval = "jangka_waktu_kplp_ut_dirjen_approval_001";
        public const string PaidMessage = "jangka_waktu_kplp_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "jangka_waktu_kplp_st_generate_billing_code_001";
        public const string GenerateInvoice = "jangka_waktu_kplp_st_generate_invoice_001";
        public const string Finalize = "jangka_waktu_kplp_st_finalize_001";
        public const string Reject = "jangka_waktu_kplp_st_reject_001";
    }
}
