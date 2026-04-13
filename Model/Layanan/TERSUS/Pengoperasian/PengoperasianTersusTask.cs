using MicrovacWebCore;

namespace Model.Layanan.TERSUS.Pengoperasian
{
    public class PengoperasianTersusTask : IConstant
    {
        public const string EvaluatorApproval = "tersus_op_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tersus_op_ut_coordinator_approval_001";
        public const string KasubditApproval = "tersus_op_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tersus_op_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tersus_op_ut_kabag_hukum_approval_001";

        // SERVICE TASK
        public const string Finalize = "tersus_op_st_finalize_001";
    }
}
