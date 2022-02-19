//$done();
var body=$response.body;
body=body.replace(/"limitFree":0/g, '"limitFree":1');
$done({body:body});
$notification.post("浩辰CAD无限试用", "", "");
$persistentStore.write("test","k")
