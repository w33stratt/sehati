using MicrovacWebCore;

namespace Model.Layanan.Siukak
{
    public class SiukakTask : IConstant
    {
        public const string PtsaApproval = "siukak_ut_ptsa_approval_001";
        public const string AssignEvaluator = "siukak_ut_assign_evaluator_001";
        public const string AssignAuditDate = "siukak_ut_assign_audit_date_001";
        public const string EvaluatorVerification = "siukak_ut_evaluator_verification_001";
        public const string NCUpload = "siukak_ut_nc_upload_001";
        public const string KasiApproval = "siukak_ut_kasi_approval_001";
        public const string KasubditApproval = "siukak_ut_kasubdit_approval_001";
        public const string DirekturApproval = "siukak_ut_direktur_approval_001";
        public const string KabagHukumApproval = "siukak_ut_kabag_hukum_approval_001";
        public const string AssignPermitNumber = "siukak_ut_assign_permit_number_001";
        public const string DirjenApproval = "siukak_ut_dirjen_approval_001";
        public const string DirjenSignature = "siukak_ut_dirjen_signature_001";
        public const string Finalize = "siukak_ut_finalize_001";
        public const string EvaluationPaidMessage = "siukak_msg_wait_for_evaluation_payment_001";
        public const string PaidMessage = "siukak_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateEvaluationBillingCode = "siukak_st_generate_evaluation_billing_code_001";
        public const string GenerateEvaluationInvoice = "siukak_st_generate_evaluation_invoice_001";
        public const string GenerateEvaluationReceipt = "siukak_st_generate_evaluation_receipt_001";
        public const string GenerateBillingCode = "siukak_st_generate_billing_code_001";
        public const string GenerateInvoice = "siukak_st_generate_invoice_001";
        public const string GenerateReceipt = "siukak_st_generate_receipt_001";
    }
}
