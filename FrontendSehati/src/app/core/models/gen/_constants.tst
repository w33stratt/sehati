${
    using System.Text.RegularExpressions;

	static string[] modelNamespaces = new string[] { "Model", "Model.Common", "Model.Layanan.*", "Model.Camunda", "Model.Camunda.*", "Model.Task" };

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
            inheritance.Any(i => i == "IConstant"))
            return true;

        return false;
    }

    object GetValue(Constant cons) {
      if (cons.Type.Name == "string")
        return "'" + cons.Value + "'";
      else
        return cons.Value;
    }

}$Classes($ModelFilter)[$Imports

export class $Name$TypeParameters$Inherit { $Constants[
    static readonly $Name: $Type = $GetValue;]
}]
