Grubdash Backend Web Assignment:
Requirements:
All tests are passing in Qualified
All middleware and handler functions have single responsibilities also named individually named functions, bodyGrubDash, bodyGrubText priceIsRight, dishNumValid, statusCorrect. I chose to keep it simple easy to find and to remain consistent with both controllers.
I used response.locals to pass data. dishSpace and orderExists looks up the ID once and save to res. Then handlers read from there so there is no repeat. 
.all(methodNotAllowed) on every route(…) call ends with “ .all…” so no unsupported methods return a error 405.
Id cannot be overwritten so both update handlers copy only editable fields and cannot assign id.

Debugging
Before even writing any code or access controllers, I ran a test and started with 5 passing items which is better than seeing 0. I understood my tasks were to connect each controller and create a route path and there were none. Came across Path not found and understood that mean no rout for that path yet. Mispelled names is how I have been usually getting Reference Errors. I utilized find to work my way around that making sure there were no spelling errors. Based on a previous submission, found from a finished project I noticed I had a broken router chain. Listed router.route(“/:dishId”) and it was on separate lines. I rewrote them as chains instead. 

Log:
Did not constantly take a look at the time while running tests, but may have ran my first test on 11/30/2026 at 8:35 pm est. That is when I First started.
Ran a second test after setting up list for dishes finally understanding the structure after speaking with Ruby roughly 1:05pm 12/01/2026
Reviewed maadderredd github submission roughly around 1:10pm and was able to fix 404 and 405 failures by adding methodNotallowed to routers. Test went to 32 passed 36 failed.
8:30pm 12/01/2026 Built order controllers and router for list, create, read update, delete and all test were passing. Made sure requirements were met and started Readme file. 
9:00pm Writing Readme file.

References:
I did review the entire GrubDash project from a public resource found Github from user maadderredd. I did not copy, just used the approach to fix my router.js and understand the main purpose and structure. From the looks of their file, they validate inside each handler and mine separate named handlers with completely different names etc…

Also used Claude Ai to complete syntax error debugging, missing items like closed brackets or => where needed. Also helped to explain error messages in more detail so I could better understand what I was doing wrong. I created the codes based on research and the reference data found online. 


