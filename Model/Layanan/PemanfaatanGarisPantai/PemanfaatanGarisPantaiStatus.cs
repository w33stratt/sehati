namespace Model.Layanan.PemanfaatanGarisPantai
{
    public enum PemanfaatanGarisPantaiStatus
    {
        Submitted = 10,

        VerifiedByPortAuthority = 20,

        ApprovedByEvaluator = 30,
        ReturnedByEvaluator = 31,

        ApprovedByCoordinator = 40,
        ReturnedByCoordinator = 41,

        ApprovedByKasubdit = 50,
        ReturnedByKasubdit = 51,

        ApprovedByDirektur = 60,
        ReturnedByDirektur = 61,

        ApprovedByKabagHukum = 70,
        ReturnedByKabagHukum = 71,

        ApprovedByDirjen = 80,
        ReturnedByDirjen = 81,

        Rejected = 777,
        Revised = 888,
        Finished = 999,
    }
}
