${
    using System.Text.RegularExpressions;

	static string[] modelNamespaces = new string[] { "Model", "Model.Common", "Model.Dwh", "Model.Portal", "Model.Layanan.*", "Model.Task" };
    static string[] viewModelNamespaces = new string[] { "Model.Dto", "Model.Common.Dto", "Model.Dwh.Dto",
        "Model.Layanan.Dto", "Model.Layanan.*.Dto", "Model.Camunda", "Model.Camunda.*", "Model.Simponi", "Model.Oss.Dto", "Model.Job"
    };

    static string WildcardToRegex(string str) => "^" + Regex.Escape(str).Replace("\\*", ".*") + "$";

    Template(Settings settings)
    {
        settings.IncludeAllProjects();
        settings.PartialRenderingMode = PartialRenderingMode.Combined;
        settings.OutputFilenameFactory = file =>
        {
            var fileName = file.Name;
            fileName = Char.ToLowerInvariant(fileName[0]) + fileName.Substring(1);
            return fileName.Replace(".cs", ".ts");
        };
    }

	  string Inherit(Class c)
	  {
		    if (c.BaseClass != null && c.BaseClass.Name != "IdentityUser")
			      if (c.BaseClass.IsGeneric)
				        return " extends " + c.BaseClass.ToString() + c.BaseClass.TypeArguments;
			      else
				        return " extends " + c.BaseClass.ToString();
		    else
			    return  "";
	  }

    IEnumerable<string> GetInheritance(Class item) {
        if (item.BaseClass != null)
        {
            yield return item.BaseClass.Name;
            yield return item.BaseClass.FullName;
        }

        foreach (var implementedInterface in item.Interfaces)
        {
            yield return implementedInterface.Name;
            yield return implementedInterface.FullName;
        }
    }

    List<string> GetImportString(Type t) {
        var result = new List<string>();

        if (t.IsPrimitive && !t.IsEnum && !t.IsEnumerable) { return result; }
        if (t.Name == "IFormFile" || (t.IsEnumerable && t.TypeArguments.Any(x => x.Name == "IFormFile"))) { return result; }
        if (t.Name == "any") { return result; }
        if (t.Name == "DateOnly") { return result; }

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

	  string Imports(Class c){
        if (c.Name == "BaseEntity")
            return "";

        List<string> needImports = new List<string>();

        foreach(var p in c.Properties.ToList()) {
            if (p.Attributes.Any(a => a.Name == "NotImported")) { continue; }
            needImports.AddRange(GetImportString(p.Type));
        }

		    if (c.BaseClass != null && c.BaseClass.Name != "IdentityUser") {
			    needImports.Add("import { " + c.BaseClass.Name +" } from './" + c.BaseClass.name + "';");
		    }

		    return String.Join("\n", needImports.Distinct());
	  }

    bool ModelFilter(Class item) {
        if (item.Attributes.Any(attr => attr.Name == "NotGenerated"))
            return false;

        var inheritance = GetInheritance(item);

        if (modelNamespaces.Any(ns => Regex.IsMatch(item.Namespace, WildcardToRegex(ns))) &&
            inheritance.Any(i => i == "IModel" || i == "BaseEntity"))
            return true;
        else if (viewModelNamespaces.Any(vmns => Regex.IsMatch(item.Namespace, WildcardToRegex(vmns))))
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
        else if (prop.Attributes.Any(a => a.Name == "ForeignKey"))
            return true;
        return false;
    }

    string ConvertType(Property prop) {
        if (prop.Type.Name == "IFormFile")
            return "File";
        if (prop.Type.IsEnumerable && prop.Type.TypeArguments.Any(x => x.Name == "IFormFile"))
            return "File[]";
        if (prop.Type.Name == "LTree")
            return "string";
        if (prop.Type.Name == "DateOnly")
            return "Date";
        return prop.Type.ToString();
    }

}$Classes($ModelFilter)[$Imports

export interface $Name$TypeParameters$Inherit { $Properties($PropertyFilter)[
    $name?: $ConvertType;]
}]
