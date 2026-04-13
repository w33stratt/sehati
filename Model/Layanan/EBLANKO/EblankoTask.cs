using MicrovacWebCore;

namespace Model.Layanan.EBLANKO;
public class EblankoTask : IConstant
{
    // USER TASK
    public const string OperatorVerification = "eblanko_ut_operator_verification_001";
    public const string TreasurerApproval = "eblanko_ut_treasurer_approval_001";
    public const string PaidMessage = "eblanko_msg_wait_for_payment_001";

    // SERVICE TASK
    public const string GenerateBillingCode = "eblanko_st_generate_billing_code_001";
    public const string GenerateInvoice = "eblanko_st_generate_invoice_001";
    public const string GenerateReceipt = "eblanko_st_generate_receipt_001";
}
