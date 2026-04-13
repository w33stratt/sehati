using MicrovacWebCore;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTersusTask : IConstant
    {
        public const string EvaluatorApproval = "tersus_jo_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tersus_jo_ut_coordinator_approval_001";
        public const string KasubditApproval = "tersus_jo_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tersus_jo_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tersus_jo_ut_kabag_hukum_approval_001";
        public const string PaidMessage = "tersus_jo_msg_wait_for_payment_001";

        // SERVICE TASK	
        public const string GenerateBillingCode = "tersus_jo_st_generate_billing_code_001";
        public const string GenerateInvoice = "tersus_jo_st_generate_invoice_001";
        public const string Finalize = "tersus_jo_st_finalize_001";
    }
}
