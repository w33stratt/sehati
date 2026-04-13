using MicrovacWebCore;

namespace Model.Layanan.PerpanjanganKerjaKeruk
{
    public class PerpanjanganKerjaKerukTask : IConstant
    {
        public const string AssignAuditDate = "keruk_pj_ut_assign_audit_date_001";
        public const string EvaluatorApproval = "keruk_pj_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "keruk_pj_ut_coordinator_approval_001";
        public const string KasubditApproval = "keruk_pj_ut_kasubdit_approval_001";
        public const string DirekturApproval = "keruk_pj_ut_direktur_approval_001";
        public const string KabagHukumApproval = "keruk_pj_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "keruk_pj_ut_sesdit_approval_001";
        public const string DirjenApproval = "keruk_pj_ut_dirjen_approval_001";
        public const string PaidMessage = "keruk_pj_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "keruk_pj_st_generate_billing_code_001";
        public const string GenerateInvoice = "keruk_pj_st_generate_invoice_001";
        public const string GenerateReceipt = "keruk_pj_st_finalize_001";
        public const string Reject = "keruk_pj_st_reject_001";
    }
}
