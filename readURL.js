var url=$persistentStore.read("url");
if(url!=null){
//$notification.post("success", "", url);
$done({body:url,status: 200});
}else{
$done({body:"",status: 200});
}
