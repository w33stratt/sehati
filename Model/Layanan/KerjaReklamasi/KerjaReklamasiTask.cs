using MicrovacWebCore;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiTask : IConstant
    {
        public const string AssignAuditDate = "reklamasi_kj_ut_assign_audit_date_001";
        public const string EvaluatorApproval = "reklamasi_kj_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "reklamasi_kj_ut_coordinator_approval_001";
        public const string KasubditApproval = "reklamasi_kj_ut_kasubdit_approval_001";
        public const string DirekturApproval = "reklamasi_kj_ut_direktur_approval_001";
        public const string KabagHukumApproval = "reklamasi_kj_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "reklamasi_kj_ut_sesdit_approval_001";
        public const string DirjenApproval = "reklamasi_kj_ut_dirjen_approval_001";
        public const string PaidMessage = "reklamasi_kj_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "reklamasi_kj_st_generate_billing_code_001";
        public const string GenerateInvoice = "reklamasi_kj_st_generate_invoice_001";
        public const string Finalize = "reklamasi_kj_st_finalize_001";
        public const string Reject = "reklamasi_kj_st_reject_001";
    }
}
