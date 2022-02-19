if($request.url.indexOf("mplay.php")>-1){

//$notification.post("age动漫", "","");

var url=unescape($request.url);
url=url.split("url=")[1];
if(url.indexOf("&")>-1){
var index=url.lastIndexOf("&");
url=url.slice(0,index);
}
var info={url:url};
}else{
var body=$response.body;

var info=JSON.parse(body);
}
//body=body.replace(/if\(data\['success'\]\s*==\s*1\)/, "alert(data['url']);if(data['success'] == 1)");
//$done({body:body});
$notification.post("age动漫", "", info.url);

$persistentStore.write(info.url,"url");
$done({});

//$persistentStore.write("test","k")
