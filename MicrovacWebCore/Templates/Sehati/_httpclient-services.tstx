${
    using Typewriter.Extensions.WebApi;
    using System.Text;    

    static string[] controllerNamespaces = new string[]
    {
      "ServiceSehati.Controllers",
      "ServiceSehati.Controllers.Layanan"
    };

    static string[] apiVersion = new string[] { "v1" };

    string ServiceName(Class c) => c.Name.Replace("Controller", "Service");
    string GetCamelCase(string str) => $"{Char.ToLowerInvariant(str[0]) + str.Substring(1)}";
    string TrimStringAfter(string str, char token) => str.Contains(token) ? str.Split(token)[0] : str;    

    Template(Settings settings)
    {
        settings.IncludeAllProjects();
        settings.OutputFilenameFactory = file =>
        {
            var fileName = file.Name.Replace("Controller", ".service");
            fileName = GetCamelCase(fileName);
            return fileName.Replace(".cs", ".ts");
        };
    }

    IEnumerable<string> GetInheritance(Class item)
    {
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

        if (item.BaseClass != null)
          foreach (var parentInheritance in GetInheritance(item.BaseClass))
            yield return parentInheritance;
    }

    bool ServiceFilter(Class item)
    {
        if (item.Attributes.Any(attr => attr.Name == "NotGenerated"))
            return false;

        if (!controllerNamespaces.Contains(item.Namespace))
            return false;

        var inheritance = GetInheritance(item);

        if (item.Name != "ModelController" &&
            item.Name != "ReadOnlyController"  &&
            item.Name != "CrudController" &&
            item.Name != "ModelControllerAsync" &&
            item.Name != "ReadOnlyControllerAsync"  &&
            item.Name != "CrudControllerAsync" &&
            item.Name != "BaseCamundaControllerAsync" &&
            inheritance.Any(i =>
                i == "ModelController" ||
                i == "ReadOnlyController" ||
                i == "CrudController" ||
                i == "ModelControllerAsync" ||
                i == "ReadOnlyControllerAsync" ||
                i == "CrudControllerAsync" ||
                i == "ControllerBase" ||
                i == "IController"
            )
        )
            return true;

        return false;
    }

    string Imports(Class item)
    {
		    List<string> neededImports = new List<string>();

        foreach (var method in ApiMethods(item))
        {
            if (method.Attributes.Any(a => a.Name == "NotImported"))
              continue;

            if (!method.Type.IsPrimitive &&
                method.Type.Name != "IActionResult" &&
                method.Type.Name != "FileStreamResult" &&
                method.Type.Name != "FileContentResult" &&
                method.Type.Name != "void")
                neededImports.Add(GetImport(method.Type));

            foreach (var p in method.Parameters)
            {
                // Special Case
                if (p.Type.IsEnumerable && p.Type.TypeArguments.Any(t => t.Name == "IFormFile"))
                    continue;
                if (p.Type.IsEnumerable && p.Type.TypeArguments.Any(t => t.Name.Contains("DragDropViewModel"))) {
                    neededImports.Add(GetImport("DragDropViewModel"));
                    continue;
                }

                if (!p.Type.IsPrimitive || p.Type.IsEnum) {
                    neededImports.Add(GetImport(p.Type));
                }
            }
        }

        foreach (var attr in item.Attributes)
        {
            if (attr.name == "import")
                neededImports.AddRange(attr.Arguments.Select(a => GetImport(a.Value.ToString())));
        }

        var firstType = GetFirstType(item);
        if (firstType != null)
            neededImports.Add(GetImport(firstType));

		    return String.Join("\n", neededImports.Where(e => !string.IsNullOrWhiteSpace(e)).Distinct());
    }

    string GetImport(Type type) {
        // Remove array and generics
        var cleanType = TrimStringAfter(TrimStringAfter(type.Name, '['), '<');
        var cleanTypeCamelCase = TrimStringAfter(TrimStringAfter(type.name, '['), '<');

        if (type.name == "any")
            return null;

        // TEMPORARY HACK
        if (type.name.Contains("[key"))
            return null;

        return "import { " + cleanType + " } from '@app/core/models/gen/" + cleanTypeCamelCase + "';";
    }

    string GetImport(String type) {
        // Remove array and generics
        var cleanType = TrimStringAfter(TrimStringAfter(type, '['), '<');
        if (type.Contains("[key"))
            return null;
        return "import { " + cleanType + " } from '@app/core/models/gen/" + GetCamelCase(cleanType) + "';";
    }

    bool IsCrudController(Class item)
    {
        var inheritance = GetInheritance(item);
        return inheritance.Any(i => i == "CrudController" || i == "CrudControllerAsync");
    }

    bool IsReadOnlyController(Class item)
    {
        var inheritance = GetInheritance(item);
        return inheritance.Any(i => i == "ReadOnlyController" || i == "ReadOnlyControllerAsync");
    }

    Type GetFirstType(Class item)
    {
        if (item.BaseClass == null)
          return null;
        if (item.BaseClass == "CrudControllerAsync"
          || item.BaseClass == "CrudController"
          || item.BaseClass == "ReadOnlyControllerAsync"
          || item.BaseClass == "ReadOnlyController")
          return item.BaseClass.TypeArguments.FirstOrDefault();

        return GetFirstType(item.BaseClass);
    }

    Type GetSecondType(Class item)
    {
        if (item.BaseClass == null)
          return null;
        if (item.BaseClass == "CrudControllerAsync"
          || item.BaseClass == "CrudController"
          || item.BaseClass == "ReadOnlyControllerAsync"
          || item.BaseClass == "ReadOnlyController")
          return item.BaseClass.TypeArguments.LastOrDefault();

        return GetSecondType(item.BaseClass);
    }

    string GetLowerFirstType(Class item)
    {
        var type = GetFirstType(item);
        return $"{type.Name.ToLower()}";
    }

    string GetHttpMethod(Method method)
    {
        var methodWithRoute = GetMethodWithRoute(method);
        if (methodWithRoute == null)
          return null;

        return methodWithRoute.HttpMethod().ToUpperInvariant();
    }

    bool IsEnumerableParameter(Method method, string parameterName)
    {
        var parameter = method.Parameters.FirstOrDefault(e => e.name == parameterName);
        if (parameter == null)
            return false;
        return parameter.Type.IsEnumerable;
    }

    Dictionary<string, string> ParseQueryString(string requestQueryString)
    {
        Dictionary<string, string> rc = new Dictionary<string, string>();
        string[] ar1 = requestQueryString.Split(new char[] { '&', '?' });
        foreach (string row in ar1)
        {
            if (string.IsNullOrEmpty(row)) continue;
            int index = row.IndexOf('=');
            if (index < 0) continue;
            rc[Uri.UnescapeDataString(row.Substring(0, index))] = Uri.UnescapeDataString(row.Substring(index + 1)); // use Unescape only parts
         }
         return rc;
    }

    string GetUrl(Method method)
    {
        var methodRoute = GetMethodRoute(method);
        if (methodRoute == null)
          return null;

        var url = "urlJoin(this.serverUrl, ";
        var urlParts = methodRoute.Split('/').ToList();
        if (urlParts.Count > 0) {
            var lastUrl = urlParts.Last();
            if (lastUrl.Contains("?")) {
                urlParts.RemoveAt(urlParts.Count - 1);
                var lastUrlParts = lastUrl.Split('?').ToList();
                urlParts.Add(lastUrlParts.First());
                urlParts.Add("?" + lastUrlParts.Last());
            }
        }

        foreach(var u in urlParts)
        {
            if (u == "api")
                continue;
            if (apiVersion.Contains(u))
                continue;

            var neu = u;
            if (!neu.Contains("{"))
                neu = neu.ToLowerInvariant();

            neu = System.Text.RegularExpressions.Regex.Replace(neu, @"\${(.*?)}", "${$1.toString()}");
            url += "`" + neu + "`, ";
        }

        url = System.Text.RegularExpressions.Regex.Replace(url, @", ''", "");
        url = url.Remove(url.Length - 2);
        return url + ")";
    }

    string GetControllerRoute(Class clazz)
    {
        var routeAttr = clazz.Attributes.FirstOrDefault(attr => attr.Name == "Route");
        if (routeAttr == null)
            return null;

        return routeAttr.Value.Replace("[controller]", clazz.Name.Replace("Controller", "")).ToLowerInvariant();
    }

    string GetMethodRoute(Method method)
    {
        var methodWithRoute = GetMethodWithRoute(method);
        if (methodWithRoute == null)
            return null;

        var controllerRoute = GetControllerRoute((Class)method.Parent);
        var httpMethodAttr = methodWithRoute.Attributes.FirstOrDefault(attr =>
                attr.Name == "HttpPost" ||
                attr.Name == "HttpPut" ||
                attr.Name == "HttpGet" ||
                attr.Name == "HttpPatch" ||
                attr.Name == "HttpDelete");

        var route = httpMethodAttr.Value;
        if (route == null)
          route = "";

        return controllerRoute + "/" + route.Replace("{", "${");
    }

    Method GetMethodWithRoute(Method method)
    {
        var isApi = method.Attributes.Any(attr =>
                attr.Name == "HttpPost" ||
                attr.Name == "HttpPut" ||
                attr.Name == "HttpGet" ||
                attr.Name == "HttpPatch" ||
                attr.Name == "HttpDelete");

        if (isApi)
          return method;

        var clazz = (Class)method.Parent;        
        if (clazz.BaseClass == null)
          return null;

        var ancestorMethod = TraceMethod(clazz.BaseClass, method.Name);        
        if (ancestorMethod == null)
          return null;

        return GetMethodWithRoute(ancestorMethod);
    }

    Method TraceMethod(Class clazz, string name)
    {
        var method = clazz.Methods.FirstOrDefault(e => e.Name == name);
        if (method != null)
          return method;

        if (method == null && clazz.BaseClass == null)
          return null;

        return TraceMethod(clazz.BaseClass, name);
    }

    string GetParameters(Method method)
    {
        var parameters = new List<string>();

        foreach (var p in method.Parameters) {
            if (p.Attributes.Any(attr => attr.Name == "FromBody"))
                parameters.Add("model: " + p.Type.Name);
            else if (p.Attributes.Any(attr => attr.Name == "FromForm"))
                parameters.Add(p.name + ": FormData");
            else
                parameters.Add(p.Name + ": " + p.Type.Name);
        }

        if (IsGet(method))
            parameters.Add("query?: Query");

        return string.Join(", ", parameters);
    }

    List<Method> ApiMethods(Class item)
    {
        var result = new List<Method>();
        foreach (var method in item.Methods)
        {
            var isNotGenerated = method.Attributes.Any(attr => attr.Name == "NotGenerated");
            if (isNotGenerated)
                continue;

            result.Add(method);
        }

        return result;
    }

    bool IsForm(Method method)
    {
        var result = false;
        foreach (var p in method.Parameters) {
            result = p.Attributes.Any(attr => attr.Name == "FromForm");
            if (result)
                break;
        }
        return result;
    }

    bool IsGet(Method method)
    {
        var methodWithRoute = GetMethodWithRoute(method);
        if (methodWithRoute == null)
            return false;

        var result = methodWithRoute.Attributes.Any(attr => attr.Name == "HttpGet");
        return result;
    }

    bool IsBody(Method method)
    {
        var methodWithRoute = GetMethodWithRoute(method);
        if (methodWithRoute == null)
            return false;

        var result = methodWithRoute.Attributes.Any(attr => attr.Name == "HttpPost" || attr.Name == "HttpPut");
        return result;
    }

    bool IsBlob(Method method)
    {
        if (method.Type.Name == "FileStreamResult" || method.Type.Name == "FileContentResult")
            return true;
        return false;
    }

    bool IsAnyType(Type type)
    {
        if (type.Name == "IActionResult" || type.Name == "FileStreamResult" || type.Name == "FileContentResult")
            return true;
        return false;
    }    

}$Classes($ServiceFilter)[import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
$Imports
$IsCrudController[import { CrudServiceAsync } from '@app/core/services/crud';][]

@Injectable({ providedIn: 'root' })
export class $ServiceName $IsCrudController[implements CrudServiceAsync<$GetFirstType[$Name], $GetSecondType[$Name]>][] {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    $IsCrudController[
    public createOrUpdateAsync(model: $GetFirstType[$Name]): Observable<$GetSecondType[$Name]> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: $GetFirstType[$Name]): Observable<$GetSecondType[$Name]> {
        return this.postAsync(model);
    }

    public updateAsync(model: $GetFirstType[$Name]): Observable<$GetSecondType[$Name]> {
        return this.putAsync(model);
    }]
    $ApiMethods[
    public $name($GetParameters): Observable<$Type[$IsAnyType[any][$Name]]> {
        $IsGet[let request = RequestHelper.getRequest(
            $IsBody[model][null],
            query,
            false
        );][let request = RequestHelper.getRequest(
            $IsBody[model][null],
            null,
            false
        );]
        $IsForm[request.headers = request.headers.delete('Content-Type');][]$IsBlob[request.responseType = 'blob';][]
        return this.httpClient.request<$Type[$IsAnyType[any][$Name]]>('$GetHttpMethod', $GetUrl, request);
    }
    ]
}]
