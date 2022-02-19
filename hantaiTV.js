if($request.headers["Range"]=="bytes=0-1"){
$notification.post("hantaiTV", "", $request.url);
$persistentStore.write($request.url,"url");
}
$done({});
