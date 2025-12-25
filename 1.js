
			window.onload=function()
			{
				var photo1=document.querySelector(".mainphoto")
				var arrow1=document.querySelector(".jianleft")
				var arrow2=document.querySelector(".jianright")
				var top=document.querySelector(".maintop")
				
				var imgList=["大图片.avif","logo2.png","logo.png"]
				var i=0;
				photo1.onmouseenter=function(){arrow1.style.display='block',arrow2.style.display='block'}
				top.onmouseleave=function(){arrow1.style.display='none',arrow2.style.display='none'}
				arrow1.onclick=function()
				{
					
					i=(i-1+imgList.length)%imgList.length;
					
					
					photo1.setAttribute('src',imgList[i])
				
					
					
			    }
				arrow2.onclick=function()
				{
					i=(i+1)%imgList.length;
					
					
					photo1.setAttribute('src',imgList[i])
				
					
				}
				
			}