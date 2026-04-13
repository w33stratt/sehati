using MicrovacWebCore;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTuksTask : IConstant
    {
        public const string EvaluatorApproval = "tuks_jo_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tuks_jo_ut_coordinator_approval_001";
        public const string KasubditApproval = "tuks_jo_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tuks_jo_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tuks_jo_ut_kabag_hukum_approval_001";
        public const string PaidMessage = "tuks_jo_msg_wait_for_payment_001";

        // SERVICE TASK	
        public const string GenerateBillingCode = "tuks_jo_st_generate_billing_code_001";
        public const string GenerateInvoice = "tuks_jo_st_generate_invoice_001";
        public const string Finalize = "tuks_jo_st_finalize_001";
    }
}
