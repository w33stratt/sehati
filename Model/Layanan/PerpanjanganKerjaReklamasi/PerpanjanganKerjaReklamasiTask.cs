using MicrovacWebCore;

namespace Model.Layanan.PerpanjanganKerjaReklamasi
{
    public class PerpanjanganKerjaReklamasiTask : IConstant
    {
        public const string AssignAuditDate = "reklamasi_pj_ut_assign_audit_date_001";
        public const string EvaluatorApproval = "reklamasi_pj_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "reklamasi_pj_ut_coordinator_approval_001";
        public const string KasubditApproval = "reklamasi_pj_ut_kasubdit_approval_001";
        public const string DirekturApproval = "reklamasi_pj_ut_direktur_approval_001";
        public const string KabagHukumApproval = "reklamasi_pj_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "reklamasi_pj_ut_sesdit_approval_001";
        public const string DirjenApproval = "reklamasi_pj_ut_dirjen_approval_001";
        public const string PaidMessage = "reklamasi_pj_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "reklamasi_pj_st_generate_billing_code_001";
        public const string GenerateInvoice = "reklamasi_pj_st_generate_invoice_001";
        public const string GenerateReceipt = "reklamasi_pj_st_finalize_001";
        public const string Reject = "reklamasi_pj_st_reject_001";
    }
}
