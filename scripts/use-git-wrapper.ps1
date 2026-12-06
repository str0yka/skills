# Run once in the PowerShell session you use for this checkout.
$gitExecutable = (Get-Command git.exe -CommandType Application -ErrorAction Stop).Source
$nodeExecutable = (Get-Command node.exe -CommandType Application -ErrorAction Stop).Source
$gitWrapper = Join-Path $PSScriptRoot 'git-wrapper.mjs'

$gitFunction = {
    # Windows PowerShell drops some quotes and empty arguments when it calls native commands.
    $arguments = ConvertTo-Json -Compress -InputObject ([string[]]$args)
    $encoded = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($arguments))
    if ($MyInvocation.ExpectingInput) {
        $input | & $nodeExecutable $gitWrapper $gitExecutable $encoded
    } else {
        & $nodeExecutable $gitWrapper $gitExecutable $encoded
    }
}.GetNewClosure()
Set-Item -Path 'Function:\global:git' -Value $gitFunction
