${
    using System.Text.RegularExpressions;

	  static string[] modelNamespaces = new string[] { "Model", "Model.Common", "Model.Layanan", "Model.Layanan.*" };

    static string WildcardToRegex(string str) => "^" + Regex.Escape(str).Replace("\\*", ".*") + "$";

    Template(Settings settings)
    {
        settings.IncludeAllProjects();
        settings.OutputFilenameFactory = file =>
        {
            var fileName = file.Name;
            fileName = Char.ToLowerInvariant(fileName[0]) + fileName.Substring(1);
            return fileName.Replace(".cs", ".ts");
        };
    }

     bool EnumFilter(Enum item) {
        if (item.Attributes.Any(attr => attr.Name == "NotGenerated"))
            return false;
        if (modelNamespaces.Any(ns => Regex.IsMatch(item.Namespace, WildcardToRegex(ns))))
            return true;
        return false;
    }

}$Enums($EnumFilter)[export enum $Name { $Values[
	$Name = $Value,]
}]
