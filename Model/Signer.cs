using Model.Common;

namespace Model;

public class Signer : BaseEntity<long>
{
    public string Nik { get; set; }
    public string Name { get; set; }
    public bool IsPlt { get; set; }
    public bool IsPlh { get; set; }
    public string Role { get; set; }
}
