using MicrovacWebCore;

namespace Model.Layanan.PerpanjanganKerjaKerukReklamasi
{
    public class PerpanjanganKerjaKerukReklamasiTask : IConstant
    {
        public const string AssignAuditDate = "keruk_reklamasi_pj_ut_assign_audit_date_001";
        public const string EvaluatorApproval = "keruk_reklamasi_pj_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "keruk_reklamasi_pj_ut_coordinator_approval_001";
        public const string KasubditApproval = "keruk_reklamasi_pj_ut_kasubdit_approval_001";
        public const string DirekturApproval = "keruk_reklamasi_pj_ut_direktur_approval_001";
        public const string KabagHukumApproval = "keruk_reklamasi_pj_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "keruk_reklamasi_pj_ut_sesdit_approval_001";
        public const string DirjenApproval = "keruk_reklamasi_pj_ut_dirjen_approval_001";
        public const string PaidMessage = "keruk_reklamasi_pj_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "keruk_reklamasi_pj_st_generate_billing_code_001";
        public const string GenerateInvoice = "keruk_reklamasi_pj_st_generate_invoice_001";
        public const string GenerateReceipt = "keruk_reklamasi_pj_st_finalize_001";
        public const string Reject = "keruk_reklamasi_pj_st_reject_001";
    }
}
