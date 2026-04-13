${
    using System.Text.RegularExpressions;

	static string[] interfaceNamespaces = new string[] { "Model", "Model.Common", "Model.Interfaces", "Model.Layanan", "Model.Layanan.*" };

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

    List<string> GetImportString(Type t) {
        var result = new List<string>();

        if (t.IsPrimitive && !t.IsEnum && !t.IsEnumerable) { return result; }
        if (t.Name == "IFormFile" || (t.IsEnumerable && t.TypeArguments.Any(x => x.Name == "IFormFile"))) { return result; }
        if (t.Name == "any") { return result; }

        if (t.IsEnumerable) {
            foreach(var ta in t.TypeArguments) {
                result.AddRange(GetImportString(ta));
            }
        }
        else {
            var importString = "import { " + t.Name.TrimEnd('[',']') + " } from './" + t.name.TrimEnd('[',']') + "';";
            result.Add(importString);
        }

        return result;
    }

	  string Imports(Interface c){
        List<string> needImports = new List<string>();

        foreach(var p in c.Properties.ToList()) {
            if (p.Attributes.Any(a => a.Name == "NotImported")) { continue; }
            needImports.AddRange(GetImportString(p.Type));
        }

		    return String.Join("\n", needImports.Distinct());
	  }

    bool InterfaceFilter(Interface item) {
        if (item.Attributes.Any(attr => attr.Name == "NotGenerated"))
            return false;
        if (interfaceNamespaces.Any(ns => Regex.IsMatch(item.Namespace, WildcardToRegex(ns))))
            return true;
        return false;
    }

    bool PropertyFilter(Property prop) {
        if (prop.Attributes.Any(a => a.Name == "NotGenerated"))
            return false;
        return true;
    }

    bool IsPropertyNullable(Property prop) {
        if (prop.Type.IsNullable)
            return true;
        return false;
    }

    string ConvertType(Property prop) {
        if (prop.Type.Name == "IFormFile")
            return "File";
        if (prop.Type.IsEnumerable && prop.Type.TypeArguments.Any(x => x.Name == "IFormFile"))
            return "File[]";
        return prop.Type.ToString();
    }

}$Interfaces($InterfaceFilter)[$Imports

export interface $Name$TypeParameters { $Properties($PropertyFilter)[
    $name?: $ConvertType;]
}]
