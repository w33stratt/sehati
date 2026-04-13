using MicrovacWebCore;

namespace Model.Layanan.TERSUS.PerpanjanganPengembangan
{
    public class PerpanjanganPengembanganTersusTask : IConstant
    {
        public const string EvaluatorApproval = "tersus_jg_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tersus_jg_ut_coordinator_approval_001";
        public const string KasubditApproval = "tersus_jg_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tersus_jg_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tersus_jg_ut_kabag_hukum_approval_001";
        public const string DirjenApproval = "tersus_jg_ut_dirjen_approval_001";
        public const string PaidMessage = "tersus_jg_msg_wait_for_payment_001";

        // SERVICE TASK	
        public const string GenerateBillingCode = "tersus_jg_st_generate_billing_code_001";
        public const string GenerateInvoice = "tersus_jg_st_generate_invoice_001";
        public const string Finalize = "tersus_jg_st_finalize_001";
    }
}
