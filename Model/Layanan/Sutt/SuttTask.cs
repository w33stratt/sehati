using MicrovacWebCore;

namespace Model.Layanan.Sutt
{
    public class SuttTask : IConstant
    {
        public const string EvaluatorApproval = "kabel_sutt_kplp_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "kabel_sutt_kplp_ut_coordinator_approval_001";
        public const string KasubditApproval = "kabel_sutt_kplp_ut_kasubdit_approval_001";
        public const string DirekturApproval = "kabel_sutt_kplp_ut_direktur_approval_001";
        public const string KabagHukumApproval = "kabel_sutt_kplp_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "kabel_sutt_kplp_ut_sesdit_approval_001";
        public const string DirjenApproval = "kabel_sutt_kplp_ut_dirjen_approval_001";
        public const string PaidMessage = "kabel_sutt_kplp_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "kabel_sutt_kplp_st_generate_billing_code_001";
        public const string GenerateInvoice = "kabel_sutt_kplp_st_generate_invoice_001";
		public const string Finalize = "kabel_sutt_kplp_st_finalize_001";
        public const string Reject = "kabel_sutt_kplp_st_reject_001";
    }
}
