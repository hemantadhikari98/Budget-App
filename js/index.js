//start variable area coding
let budget_btn = document.getElementById("budget-btn");
let budget = document.getElementById("budget");
let t_budget = document.getElementById("total-budget");
let product_btn = document.getElementById("product-btn");
let title = document.getElementById("title");
let cost = document.getElementById("cost");
let expence_list = document.getElementById("expence-list");
let expence = document.getElementById("expence");
let balance = document.getElementById("balance");
//end variable area coding
//start store budget in local storage
budget_btn.onclick = function(e){
    e.preventDefault();
    if(budget.value != ""){
        localStorage.setItem("budget",budget.value);
        location.href = location.href;
    }else{alert("Budget is Empty!");}
}
//end store budget in local storage
//start store product in local storage
product_btn.onclick = function(e){
    e.preventDefault();
    if(title.value != "" && cost.value != ""){
        let p_title = title.value;
        let p_cost = cost.value;
        let data = {p_cost : p_cost,p_title : p_title};
        let string = JSON.stringify(data);
        localStorage.setItem("budget_"+title.value,string);
        location.href = location.href;
    }  else{alert("Field is Empty!");}
}
//end store product in local storage
//start retrive data from local storage
function all_data(){
    let i;
    for(i=0;i<localStorage.length;i++){
        let all_keys = localStorage.key(i);
        if(all_keys.match("budget_")){
            let json_data = localStorage.getItem(all_keys);
            let json_parse = JSON.parse(json_data);
            expence_list.innerHTML += '<div class="row mt-2 mb-3 b-border"><div class="col-md-6 mt-3 d-flex justify-content-between"><h5>'+json_parse.p_title+'</h5><h5 class="price">'+json_parse.p_cost+'</h5></div><div class="col-md-6 mt-3 d-flex justify-content-end"><i class="fa fa-edit edit-btn"></i>&nbsp;&nbsp;<i class="fa fa-trash delete-btn"></i></div></div>';
        }
    }
    let price_tag = document.getElementsByClassName("price");
    let price = [];
    for(i=0;i<price_tag.length;i++){
        price[i] = price_tag[i].innerHTML;
    }
    let price_int = [];
    for(i=0;i<price.length;i++){
        price_int.push(parseInt(price[i]));
    }
    let final_price = 0;
    for(i=0;i<price_int.length;i++){
        final_price += price_int[i];
    }
    expence.innerHTML = final_price;

    t_budget.innerHTML = localStorage.getItem("budget");
    let t_bgt = t_budget.innerHTML;
    let t_expence = expence.innerHTML;
    balance.innerHTML = t_bgt - t_expence;

    //start delete coding
    let delete_btn = document.getElementsByClassName("delete-btn");
    for(i=0;i<delete_btn.length;i++){
        delete_btn[i].onclick = function(){
           let cnf = window.confirm("Are You Sure to Deleted it?");
           if(cnf){
            let del_parent = this.parentElement;
            let div_parent = del_parent.parentElement;
            let h5 = div_parent.firstChild.childNodes[0].innerHTML;
            localStorage.removeItem("budget_"+h5);
            location.href = location.href;
           }else{alert("Your data is safe!");}
        }
    }
    //end delete coding
   //start edit coding
   let edit_btn = document.getElementsByClassName("edit-btn");
   for(i=0;i<edit_btn.length;i++){
    edit_btn[i].onclick = function(){
        let cnf = window.confirm("Are You Sure to Updated this?");
        if(cnf){
            let edit_parent = this.parentElement;
            let col_parent = edit_parent.parentElement;
            let h5_data = col_parent.firstChild.childNodes[0].innerHTML;
            let h5_price = col_parent.firstChild.childNodes[1].innerHTML;
            title.value = h5_data;
            cost.value = h5_price;
            title.focus();
            product_btn.innerHTML = " Update ";
            product_btn.style.background = "red";
            product_btn.onclick = function(){
                localStorage.removeItem("budget_"+h5_data);
                let p_title = title.value;
                let p_cost = cost.value;
                let data = {p_cost : p_cost,p_title : p_title};
                let string = JSON.stringify(data);
                localStorage.setItem("budget_"+title.value,string);
            }

        }else{alert("Your data is safe!");}
    }
   }
   //end edit coding
}
all_data();
//end retrive data from local storage
