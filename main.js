

var productNameInput = document.getElementById('productName')
var productPriceInput = document.getElementById('productPrice')
var productCategoryInput = document.getElementById('productCategory')
var productDescInput = document.getElementById('productDesc')
var addBtn = document.getElementById('addBtn');
var updateBtn = document.getElementById('updateBtn');


var productContainer;

if(localStorage.getItem('myProduct') != null)
{
    productContainer = JSON.parse(localStorage.getItem('myProduct'))
    displayProduct(productContainer)
}
else
{
    productContainer =[]
}




function addProduct()
{

    if(validateProductName() && validateProductPrice() && validateProductCategory() && validateProductDesc() == true )
    {
        var product={
            name:productNameInput.value,
            price:productPriceInput.value,
            category:productCategoryInput.value,
            desc:productDescInput.value
        }
    
        productContainer.push(product);
        localStorage.setItem('myProduct', JSON.stringify(productContainer))
    
        clearForm();
        displayProduct(productContainer);
    }
    else
    {
        alert('invalid')
    }

    

}

function clearForm()
{
    productNameInput.value='',
    productPriceInput.value='',
    productCategoryInput.value='',
    productDescInput.value=''
}

function displayProduct(x){

    var cartona =``;

    for(var i =0 ; i<x.length ; i++)
    {

        cartona+=` <tr>
                    <td>${i+1}</td>
                    <td>${x[i].name}</td>
                    <td>${x[i].price}</td>
                    <td>${x[i].category}</td>
                    <td>${x[i].desc}</td>
                    <td> <button onclick="setFormUpdate(${i})" class="btn btn-outline-warning">update</button></td>
                    <td> <button onclick="deleteProduct(${i})" class="btn btn-outline-danger">delete</button></td>
                </tr>`
    }
    document.getElementById('tableBody').innerHTML=cartona;
}



function searchProduct(search)
{
    var searchResult =[];
    for(var i =0 ; i< productContainer.length; i++)
    {
        if(productContainer[i].name.toLowerCase().includes(search.toLowerCase()) == true)
        {
            searchResult.push(productContainer[i])
            displayProduct(searchResult)
        }
    }
    
}



function deleteProduct(item)
{
    productContainer.splice(item,1);
    localStorage.setItem('myProduct', JSON.stringify(productContainer));
    displayProduct(productContainer);

    

}
var z ;
function setFormUpdate(updateIndex)
{
     z =updateIndex;

    productNameInput.value = productContainer[updateIndex].name;
    productPriceInput.value = productContainer[updateIndex].price;
    productCategoryInput.value = productContainer[updateIndex].category;
    productDescInput.value = productContainer[updateIndex].desc;

    updateBtn.classList.remove('d-none')
    addBtn.classList.add('d-none')


}

function updateProduct()
{
    
    productContainer[z].name = productNameInput.value;
    productContainer[z].price = productPriceInput.value;
    productContainer[z].category = productCategoryInput.value;
    productContainer[z].desc = productDescInput.value;

    displayProduct(productContainer);
    localStorage.setItem('myProduct', JSON.stringify(productContainer));

    clearForm();
    updateBtn.classList.add('d-none')
    addBtn.classList.remove('d-none')

}



function validateProductName()
{
    var regex = /^[A-Z][a-z]{3,9}$/
   if( regex.test(productNameInput.value) == true)
   {
    productNameInput.classList.replace('is-invalid' , 'is-valid')
    return true;
   }
   else{
    productNameInput.classList.add( 'is-invalid')

    return false;
   }
}
function validateProductPrice()
{
    var regex = /^[1-90]{3,9}$/
   if( regex.test(productPriceInput.value) == true)
   {
    productPriceInput.classList.replace('is-invalid' , 'is-valid')
    return true;
   }
   else{
    productPriceInput.classList.add( 'is-invalid')

    return false;
   }
}
function validateProductCategory()
{
    var regex = /^[A-Z][a-z]{3,9}$/
   if( regex.test(productCategoryInput.value) == true)
   {
    productCategoryInput.classList.replace('is-invalid' , 'is-valid')
    return true;
   }
   else{
    productCategoryInput.classList.add( 'is-invalid')

    return false;
   }
}
function validateProductDesc()
{
    var regex = /^[A-Z][a-z]{3,200}$/
   if( regex.test(productDescInput.value) == true)
   {
    productDescInput.classList.replace('is-invalid' , 'is-valid')
    return true;
   }
   else{
    productDescInput.classList.add( 'is-invalid')

    return false;
   }
}