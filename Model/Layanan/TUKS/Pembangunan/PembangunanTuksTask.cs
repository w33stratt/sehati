using MicrovacWebCore;

namespace Model.Layanan.TUKS.Pembangunan
{
    public class PembangunanTuksTask : IConstant
    {
        public const string EvaluatorApproval = "tuks_pb_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tuks_pb_ut_coordinator_approval_001";
        public const string KasubditApproval = "tuks_pb_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tuks_pb_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tuks_pb_ut_kabag_hukum_approval_001";
        public const string DirjenApproval = "tuks_pb_ut_dirjen_approval_001";
        public const string PaidMessage = "tuks_pb_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "tuks_pb_st_generate_billing_code_001";
        public const string GenerateInvoice = "tuks_pb_st_generate_invoice_001";
        public const string Finalize = "tuks_pb_st_finalize_001";
    }
}
