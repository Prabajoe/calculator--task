
        var valuedisplay=document.getElementById("getvalue")

        function display(num) {
            valuedisplay.value += num;
            
        }
         function Clear(){
            valuedisplay.value="";
         }
        function calculate(){
            try {
                valuedisplay.value=eval( valuedisplay.value)
                
            } catch (error) {
                alert("invalid")
                
            }
        }
        
    
             function del() {
                valuedisplay.value=valuedisplay.value.slice(0,-1);
                
             }