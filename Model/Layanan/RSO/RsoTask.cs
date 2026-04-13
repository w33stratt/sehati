using MicrovacWebCore;

namespace Model.Layanan.RSO
{
    public class RsoTask : IConstant
    {
        public const string AssignAuditDate = "rso_ut_assign_presentation_date_001";
        public const string PresentationUpload = "rso_ut_presentation_upload_001";
        public const string EvaluatorApproval = "rso_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "rso_ut_coordinator_approval_001";
        public const string KasubditApproval = "rso_ut_kasubdit_approval_001";
        public const string DirekturApproval = "rso_ut_direktur_approval_001";
        public const string KabagHukumApproval = "rso_ut_kabag_hukum_approval_001";
        public const string SesditApproval = "rso_ut_sesdit_approval_001";
        public const string DirjenApproval = "rso_ut_dirjen_approval_001";
        public const string PaidMessage = "rso_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "rso_st_generate_billing_code_001";
        public const string GenerateInvoice = "rso_st_generate_invoice_001";
        public const string GenerateReceipt = "rso_st_generate_receipt_001";
        public const string Finalize = "rso_st_finalize_001";
    }
}
