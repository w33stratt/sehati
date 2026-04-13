using System.Runtime.Serialization;

namespace Model
{
    public enum DredgingLocationType
    {
        [EnumMember(Value = "Kolam Pelabuhan")]
        Kolam = 100,

        [EnumMember(Value = "Alur Masuk Pelabuhan")]
        AlurPelabuhan = 101,

        [EnumMember(Value = "Area Lainnya")]
        AreaLainnya = 102,

        [EnumMember(Value = "Area Pertambangan")]
        AreaPertambangan = 103,

        [EnumMember(Value = "Alur Pelayaran")]
        AlurPelayaran = 104,
    }
}
