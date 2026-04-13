using MicrovacWebCore;

namespace Model.Layanan.TERSUS.Pembangunan
{
    public class PembangunanTersusTask : IConstant
    {
        public const string EvaluatorApproval = "tersus_pb_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tersus_pb_ut_coordinator_approval_001";
        public const string KasubditApproval = "tersus_pb_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tersus_pb_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tersus_pb_ut_kabag_hukum_approval_001";
        public const string DirjenApproval = "tersus_pb_ut_dirjen_approval_001";
        public const string PaidMessage = "tersus_pb_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "tersus_pb_st_generate_billing_code_001";
        public const string GenerateInvoice = "tersus_pb_st_generate_invoice_001";
        public const string Finalize = "tersus_pb_st_finalize_001";
    }
}
